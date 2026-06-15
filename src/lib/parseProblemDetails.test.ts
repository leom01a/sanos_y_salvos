import { describe, it, expect } from 'vitest';
import { AxiosError } from 'axios';
import { parseProblemDetails } from './parseProblemDetails';

const makeAxiosError = (data: object, message = 'Request failed') =>
  Object.assign(new AxiosError(message), {
    response: { data, status: 400, statusText: 'Bad Request', headers: {}, config: {} },
  });

describe('parseProblemDetails', () => {
  it('extracts title and detail from AxiosError response data', () => {
    const err = makeAxiosError({ title: 'Conflicto', detail: 'El usuario ya existe' });
    expect(parseProblemDetails(err)).toEqual({
      title: 'Conflicto',
      detail: 'El usuario ya existe',
    });
  });

  it('falls back to error.message when detail is missing', () => {
    const err = makeAxiosError({ title: 'Bad Request' }, 'Request failed');
    expect(parseProblemDetails(err)).toEqual({ title: 'Bad Request', detail: 'Request failed' });
  });

  it('uses default title "Error" when title is missing from response', () => {
    const err = makeAxiosError({ detail: 'Algo salió mal' });
    expect(parseProblemDetails(err)).toEqual({ title: 'Error', detail: 'Algo salió mal' });
  });

  it('returns "Error de red" when AxiosError has no response', () => {
    const err = new AxiosError('timeout');
    expect(parseProblemDetails(err)).toEqual({ title: 'Error de red', detail: 'timeout' });
  });

  it('handles plain Error objects', () => {
    const err = new Error('Something went wrong');
    expect(parseProblemDetails(err)).toEqual({ title: 'Error', detail: 'Something went wrong' });
  });

  it('handles unknown (non-Error) values', () => {
    expect(parseProblemDetails('oops')).toEqual({
      title: 'Error desconocido',
      detail: 'Intenta nuevamente.',
    });
    expect(parseProblemDetails(null)).toEqual({
      title: 'Error desconocido',
      detail: 'Intenta nuevamente.',
    });
  });
});
