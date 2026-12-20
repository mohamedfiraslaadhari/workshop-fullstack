import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Quiz } from '../../src/components/Quiz';
import { quizQuestions } from '../../src/data/quizQuestions';

const choisir = async (user, question, index) => {
  const groupe = screen.getByRole('group', { name: question.question });
  await user.click(within(groupe).getByLabelText(question.options[index]));
};

describe('Quiz', () => {
  it('affiche les 10 questions', () => {
    render(<Quiz />);
    expect(screen.getAllByRole('group')).toHaveLength(10);
  });

  it('donne 10 / 10 si toutes les réponses sont bonnes', async () => {
    const user = userEvent.setup();
    render(<Quiz />);

    for (const q of quizQuestions) {
      await choisir(user, q, q.correct);
    }
    await user.click(screen.getByRole('button', { name: 'Valider mes réponses' }));

    expect(screen.getByRole('status')).toHaveTextContent('Score : 10 / 10');
  });

  it("le score s'incrémente avec chaque bonne réponse", async () => {
    const user = userEvent.setup();
    render(<Quiz />);

    await choisir(user, quizQuestions[0], quizQuestions[0].correct);
    await choisir(user, quizQuestions[1], quizQuestions[1].correct);
    await choisir(user, quizQuestions[2], 0); // mauvaise réponse
    await user.click(screen.getByRole('button', { name: 'Valider mes réponses' }));

    expect(screen.getByRole('status')).toHaveTextContent('Score : 2 / 10');
  });

  it('donne 0 / 10 si on ne répond à rien', async () => {
    const user = userEvent.setup();
    render(<Quiz />);

    await user.click(screen.getByRole('button', { name: 'Valider mes réponses' }));

    expect(screen.getByRole('status')).toHaveTextContent('Score : 0 / 10');
  });
});