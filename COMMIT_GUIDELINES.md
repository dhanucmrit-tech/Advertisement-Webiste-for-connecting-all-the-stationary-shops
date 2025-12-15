# Commit Guidelines

## Overview

This document outlines the commit message format and workflow for the BADSHA Shopping project.

## Commit Message Format

We follow the Conventional Commits specification for clear, semantic commit messages.

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

Must be one of the following:

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (formatting, whitespace, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding or updating tests
- **chore**: Changes to build process, dependencies, or other non-code items
- **ci**: Changes to CI/CD configuration
- **security**: Security-related changes or fixes

### Scope

Optional. Indicates the section of the codebase affected:
- `auth` - Authentication system
- `api` - API endpoints
- `frontend` - React components and pages
- `db` - Database operations
- `config` - Configuration files
- `test` - Testing infrastructure
- `docs` - Documentation

### Subject

- Use imperative mood ("add" not "adds" or "added")
- Don't capitalize first letter
- No period at the end
- Limit to 50 characters
- Be specific and descriptive

### Body

Optional but recommended for non-trivial changes.

- Explain **what** and **why**, not how
- Wrap at 72 characters
- Separate from subject with a blank line
- Use bullet points for multiple changes

### Footer

Optional. Use for:
- **BREAKING CHANGE**: Describe breaking changes
- **Closes**: Reference related issues (e.g., `Closes #123`)
- **Co-authored-by**: For pair programming

## Examples

### Feature Commit
```
feat(auth): add email verification

- Generate verification codes with 24-hour expiry
- Create verify-email endpoint
- Add email modal component
- Include rate limiting for resend requests

Closes #45
```

### Bug Fix Commit
```
fix(auth): handle empty response in login

Previously, empty responses from the server would cause
JSON parsing errors. Now properly checks for empty text
before parsing.

Closes #87
```

### Documentation Commit
```
docs(auth): update API documentation

Add comprehensive endpoint descriptions, examples,
and error handling guide for authentication system.
```

### Refactoring Commit
```
refactor(auth): extract token utilities into separate module

Move generateTokenPair and tokenExpired functions to
utils/tokenManager.js for better code organization
and reusability.
```

### Test Commit
```
test(auth): add comprehensive test suite

Add 13 test cases covering:
- User registration with validation
- Login and token generation
- Token refresh mechanism
- Password reset flow
- Email verification

All tests passing: 13/13 ✓
```

### Security Commit
```
security(auth): increase password hash rounds

Increase bcrypt salt rounds from 8 to 10 for stronger
password hashing. Backward compatible with existing
password hashes.
```

## Workflow

### Before Committing

1. **Stage Changes**
   ```bash
   git add <files>
   ```

2. **Review Changes**
   ```bash
   git diff --cached
   ```

3. **Write Message**
   - Use clear, semantic format
   - Reference issues if applicable
   - Describe rationale for changes

### Making a Commit

```bash
git commit -m "type(scope): subject" -m "body" -m "footer"
```

Or use an editor for multi-line messages:
```bash
git commit
```

### Push and Create PR

```bash
git push origin feature-branch
# Open PR with detailed description
```

## Best Practices

### ✓ Do

- ✓ Commit frequently with logical groupings
- ✓ Write descriptive commit messages
- ✓ Reference issues in footer
- ✓ Use present tense ("add" not "added")
- ✓ Explain why, not just what
- ✓ Test before committing
- ✓ Keep commits atomic (single responsibility)

### ✗ Don't

- ✗ Use vague messages ("update stuff")
- ✗ Commit incomplete features
- ✗ Mix multiple features in one commit
- ✗ Include commented-out code
- ✗ Rewrite public history
- ✗ Commit secrets or credentials
- ✗ Make commits larger than 100 lines when possible

## Recent Commits (Authentication System)

```bash
# Branch: feature/auth-system
# Created: December 8, 2024

1. feat(auth): implement comprehensive authentication system

   - Add register, login, verify-email endpoints
   - Implement refresh token mechanism
   - Add password reset functionality
   - Create email verification system
   - Include rate limiting and security features

2. feat(auth): create React authentication hook

   - Build useAuth custom hook
   - Add all auth methods (register, login, logout, etc.)
   - Implement token management
   - Add error handling and loading states

3. feat(frontend): add email verification component

   - Create VerifyEmailModal component
   - Add verification code input
   - Implement resend functionality
   - Add user feedback messages

4. feat(frontend): add password reset component

   - Create ForgotPasswordModal component
   - Implement multi-step reset flow
   - Add validation and error handling
   - Create user-friendly interface

5. docs(auth): create comprehensive documentation

   - Add AUTH_DOCUMENTATION.md (150+ lines)
   - Include API reference
   - Document setup and configuration
   - Add troubleshooting guide

6. test(auth): create test suite with 13 cases

   - Write auth-tests.js with comprehensive coverage
   - Test registration, login, tokens, password reset
   - Add email verification tests
   - Include test reporting

7. ci(github): setup CI/CD pipeline

   - Create .github/workflows/ci-cd.yml
   - Configure Node.js version testing
   - Add security scanning
   - Setup build and deployment steps

8. config: add environment variable templates

   - Create .env.example with all variables
   - Create development .env
   - Document each variable's purpose
   - Include security recommendations

9. feat(auth): enhance error handling and validation

   - Improve API error messages
   - Add input validation
   - Implement proper HTTP status codes
   - Create user-friendly error displays

All commits follow Conventional Commits specification.
```

## Tips

1. **Keep Commits Small**
   - Easier to review and understand
   - Simpler to revert if needed

2. **Write Good Messages**
   - Helps with code archaeology later
   - Makes history readable

3. **Reference Issues**
   - Creates traceability
   - Auto-closes issues on merge

4. **Test Before Commit**
   - Run tests locally
   - Check for linting errors
   - Verify functionality

5. **Use Branches**
   - One feature per branch
   - Descriptive branch names
   - Keep main stable

## Tools

### Pre-commit Hook (Optional)

Create `.git/hooks/pre-commit` to validate messages:

```bash
#!/bin/bash
# Validate commit message format
message="$(<$1)"
regex='^(feat|fix|docs|style|refactor|perf|test|chore|ci|security)(\(.+\))?!?: .{1,50}'

if ! echo "$message" | grep -Eq "$regex"; then
  echo "❌ Invalid commit message format"
  exit 1
fi
```

## References

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Commit Best Practices](https://git-scm.com/book/en/v2)
- [How to Write Good Commit Messages](https://cbea.ms/git-commit/)
