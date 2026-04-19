import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import App from '../App';

vi.mock('@hello-pangea/dnd', () => ({
  DragDropContext: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  Droppable: ({ children }: { children: (p: object, s: object) => React.ReactNode }) =>
    <>{children({ innerRef: () => {}, droppableProps: {}, placeholder: null }, { isDraggingOver: false })}</>,
  Draggable: ({ children }: { children: (p: object, s: object) => React.ReactNode }) =>
    <>{children({ innerRef: () => {}, draggableProps: {}, dragHandleProps: {} }, { isDragging: false })}</>,
}));

beforeEach(() => {
  localStorage.clear();
});

// always use the header button — it's always present
async function openNewTaskModal(user: ReturnType<typeof userEvent.setup>) {
  const header = screen.getByRole('banner');
  await user.click(within(header).getByRole('button', { name: /new task/i }));
}

describe('creating a task', () => {
  it('shows the new task on the board after creation', async () => {
    const user = userEvent.setup();
    render(<App />);

    await openNewTaskModal(user);

    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/title \*/i), 'Fix login bug');
    await user.click(within(dialog).getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(screen.getByText('Fix login bug')).toBeInTheDocument();
    });
  });

  it('shows a validation error when title is empty', async () => {
    const user = userEvent.setup();
    render(<App />);

    await openNewTaskModal(user);

    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(within(dialog).getByRole('alert')).toHaveTextContent('Title is required');
    });
  });
});

describe('editing a task', () => {
  it('updates task title after editing', async () => {
    const user = userEvent.setup();
    render(<App />);

    // create task
    await openNewTaskModal(user);
    let dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/title \*/i), 'Original title');
    await user.click(within(dialog).getByRole('button', { name: /create task/i }));
    await waitFor(() => expect(screen.getByText('Original title')).toBeInTheDocument());

    // open edit modal by clicking the card title
    await user.click(screen.getByText('Original title'));

    dialog = screen.getByRole('dialog');
    const titleInput = within(dialog).getByLabelText(/title \*/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Updated title');
    await user.click(within(dialog).getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.getByText('Updated title')).toBeInTheDocument();
    });
  });
});

describe('filtering', () => {
  it('hides tasks that do not match the search query', async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const title of ['Fix login bug', 'Update readme']) {
      await openNewTaskModal(user);
      const dialog = screen.getByRole('dialog');
      await user.type(within(dialog).getByLabelText(/title \*/i), title);
      await user.click(within(dialog).getByRole('button', { name: /create task/i }));
      await waitFor(() => expect(screen.getByText(title)).toBeInTheDocument());
    }

    await user.type(screen.getByPlaceholderText(/search tasks/i), 'login');

    await waitFor(() => {
      expect(screen.getByText('Fix login bug')).toBeInTheDocument();
      expect(screen.queryByText('Update readme')).not.toBeInTheDocument();
    });
  });

  it('shows all tasks again after clearing the search', async () => {
    const user = userEvent.setup();
    render(<App />);

    await openNewTaskModal(user);
    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/title \*/i), 'Fix login bug');
    await user.click(within(dialog).getByRole('button', { name: /create task/i }));
    await waitFor(() => expect(screen.getByText('Fix login bug')).toBeInTheDocument());

    const searchInput = screen.getByPlaceholderText(/search tasks/i);
    await user.type(searchInput, 'xyz');
    await waitFor(() => expect(screen.queryByText('Fix login bug')).not.toBeInTheDocument());

    await user.clear(searchInput);
    await waitFor(() => expect(screen.getByText('Fix login bug')).toBeInTheDocument());
  });
});
