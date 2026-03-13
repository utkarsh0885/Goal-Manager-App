// DOM Elements
const goalForm = document.getElementById('goal-form');
const goalTitleInput = document.getElementById('goal-title');
const goalDescriptionInput = document.getElementById('goal-description');
const goalsList = document.getElementById('goals-list');
const emptyState = document.getElementById('empty-state');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// State
let editingGoalId = null;

// API Base URL
const API_URL = window.location.origin;

// Load goals on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGoals();
});

// Form submit handler
goalForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = goalTitleInput.value.trim();
    const description = goalDescriptionInput.value.trim();

    if (!title) {
        alert('Please enter a goal title');
        return;
    }

    if (editingGoalId) {
        await updateGoal(editingGoalId, title, description);
    } else {
        await createGoal(title, description);
    }

    resetForm();
    loadGoals();
});

// Cancel button handler
cancelBtn.addEventListener('click', () => {
    resetForm();
});

// Load all goals
async function loadGoals() {
    try {
        const response = await fetch(`${API_URL}/goals`);
        const goals = await response.json();

        if (goals.length === 0) {
            goalsList.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            goalsList.style.display = 'flex';
            emptyState.style.display = 'none';
            renderGoals(goals);
        }
    } catch (error) {
        console.error('Error loading goals:', error);
        alert('Failed to load goals. Please try again.');
    }
}

// Render goals list
function renderGoals(goals) {
    goalsList.innerHTML = '';

    goals.forEach(goal => {
        const goalCard = createGoalCard(goal);
        goalsList.appendChild(goalCard);
    });
}

// Create goal card element
function createGoalCard(goal) {
    const card = document.createElement('div');
    card.className = `goal-card ${goal.status === 'completed' ? 'completed' : ''}`;

    const createdDate = new Date(goal.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    card.innerHTML = `
        <div class="goal-header">
            <h3 class="goal-title">${escapeHtml(goal.title)}</h3>
            <span class="goal-status status-${goal.status}">${goal.status}</span>
        </div>
        ${goal.description ? `<p class="goal-description">${escapeHtml(goal.description)}</p>` : ''}
        <div class="goal-meta">Created on ${createdDate}</div>
        <div class="goal-actions">
            <button class="btn-small btn-edit" onclick="editGoal('${goal.id}')">Edit</button>
            <button
                class="btn-small btn-done"
                onclick="markAsDone('${goal.id}')"
                ${goal.status === 'completed' ? 'disabled' : ''}
            >
                ${goal.status === 'completed' ? 'Completed' : 'Mark as Done'}
            </button>
            <button class="btn-small btn-delete" onclick="deleteGoal('${goal.id}')">Delete</button>
        </div>
    `;

    return card;
}

// Create a new goal
async function createGoal(title, description) {
    try {
        const response = await fetch(`${API_URL}/goals`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        if (!response.ok) {
            throw new Error('Failed to create goal');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating goal:', error);
        alert('Failed to create goal. Please try again.');
    }
}

// Update a goal
async function updateGoal(id, title, description) {
    try {
        const response = await fetch(`${API_URL}/goals/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        if (!response.ok) {
            throw new Error('Failed to update goal');
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating goal:', error);
        alert('Failed to update goal. Please try again.');
    }
}

// Edit goal - populate form with goal data
async function editGoal(id) {
    try {
        const response = await fetch(`${API_URL}/goals`);
        const goals = await response.json();
        const goal = goals.find(g => g.id === id);

        if (!goal) {
            alert('Goal not found');
            return;
        }

        goalTitleInput.value = goal.title;
        goalDescriptionInput.value = goal.description || '';
        editingGoalId = id;

        formTitle.textContent = 'Edit Goal';
        submitBtn.textContent = 'Update Goal';
        cancelBtn.style.display = 'inline-block';

        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error loading goal:', error);
        alert('Failed to load goal. Please try again.');
    }
}

// Mark goal as done
async function markAsDone(id) {
    try {
        const response = await fetch(`${API_URL}/goals/${id}/done`, {
            method: 'PATCH'
        });

        if (!response.ok) {
            throw new Error('Failed to mark goal as done');
        }

        loadGoals();
    } catch (error) {
        console.error('Error marking goal as done:', error);
        alert('Failed to mark goal as done. Please try again.');
    }
}

// Delete goal
async function deleteGoal(id) {
    if (!confirm('Are you sure you want to delete this goal?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/goals/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete goal');
        }

        loadGoals();
    } catch (error) {
        console.error('Error deleting goal:', error);
        alert('Failed to delete goal. Please try again.');
    }
}

// Reset form to initial state
function resetForm() {
    goalForm.reset();
    editingGoalId = null;
    formTitle.textContent = 'Add New Goal';
    submitBtn.textContent = 'Add Goal';
    cancelBtn.style.display = 'none';
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make functions available globally for onclick handlers
window.editGoal = editGoal;
window.markAsDone = markAsDone;
window.deleteGoal = deleteGoal;
