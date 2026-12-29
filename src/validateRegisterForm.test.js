'use strict';

describe('Function validateRegisterForm:', () => {
  const validateRegisterForm = require('./validateRegisterForm');

  it('should be declared', () => {
    expect(validateRegisterForm).toBeInstanceOf(Function);
  });

  it('should return object', () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword1!');

    expect(typeof result).toBe('object');
  });

  it('should return success message for the valid input', () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword1!');

    expect(result.code).toBe(200);
    expect(result.message).toBe('Email and password are valid.');
  });

  it('should return error for valid email and password without number', () => {
    const result = validateRegisterForm('test@mail.com', 'P@ssword');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Password is invalid.');
  });

  it(
    'should return success message for valid email and password with' +
      ' cyrillic letters',
    () => {
      const result = validateRegisterForm('test@mail.com', 'П@роль1!');

      expect(result.code).toBe(200);
      expect(result.message).toBe('Email and password are valid.');
    },
  );

  it(
    'should return error for valid email and password without' +
      'uppercase letters',
    () => {
      const result = validateRegisterForm('test@mail.com', 'p@ssword1!');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Password is invalid.');
    },
  );

  it(
    'should return error for valid email and password has no' +
      ' special character',
    () => {
      const result = validateRegisterForm('test@mail.com', 'Password1');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Password is invalid.');
    },
  );

  it(
    'should return error for valid email and password is shorter' +
      ' than 8 characters',
    () => {
      const result = validateRegisterForm('test@mail.com', 'Pass1!');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Password is invalid.');
    },
  );

  it(
    'should return success for password with exact minimum length' +
      ' of 8 characters',
    () => {
      const result = validateRegisterForm('test@mail.com', 'Pass1!ab');

      expect(result.code).toBe(200);
      expect(result.message).toBe('Email and password are valid.');
    },
  );

  it(
    'should return error for valid email and password is longer' +
      ' than 16 characters',
    () => {
      const result = validateRegisterForm(
        'test@mail.com',
        'Password1!Password1!',
      );

      expect(result.code).toBe(422);
      expect(result.message).toBe('Password is invalid.');
    },
  );

  it('should return error for valid password and email has no @ symbol', () => {
    const result = validateRegisterForm('testmail.com', 'Password1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it('should return error for valid password and email has no domain', () => {
    const result = validateRegisterForm('test@.com', 'Password1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(
    'should return error for valid password and email with' +
      ' cyrillic letters',
    () => {
      const result = validateRegisterForm('тест@mail.com', 'Password1!');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Email is invalid.');
    },
  );

  it(
    'should return error for valid password an email with' + ' double @ symbol',
    () => {
      const result = validateRegisterForm('test@@mail.com', 'Password1!');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Email is invalid.');
    },
  );

  it('should return error for valid password and email with double .', () => {
    const result = validateRegisterForm('test@mail..com', 'Password1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it('should return error for invalid input email and password', () => {
    const result = validateRegisterForm('testmail.com', 'password');

    expect(result.code).toBe(500);
    expect(result.message).toBe('Password and email are invalid.');
  });

  it(
    'should return success for password with exact maximum length' +
      ' of 16 characters',
    () => {
      const result = validateRegisterForm('test@mail.com', 'Password1!abcdef');

      expect(result.code).toBe(200);
      expect(result.message).toBe('Email and password are valid.');
    },
  );

  it('should accept valid email with digits and allowed punctuation', () => {
    const result = validateRegisterForm(
      'user1.test+tag!#$%&*-test@mail.com',
      'P@ssword1!',
    );

    expect(result.code).toBe(200);
    expect(result.message).toBe('Email and password are valid.');
  });

  it('should return error for valid password and email with no TLD', () => {
    const result = validateRegisterForm('test@com', 'Password1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });

  it(
    'should return error for valid password and email starting' + ' with a dot',
    () => {
      const result = validateRegisterForm('.test@mail.com', 'Password1!');

      expect(result.code).toBe(422);
      expect(result.message).toBe('Email is invalid.');
    },
  );

  it('should return error for valid password and email ends with a dot', () => {
    const result = validateRegisterForm('test@mail.com.', 'Password1!');

    expect(result.code).toBe(422);
    expect(result.message).toBe('Email is invalid.');
  });
});
