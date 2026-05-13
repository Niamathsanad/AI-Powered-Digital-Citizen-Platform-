# Contributing to Afghan Digital Citizen Platform

Thank you for your interest in contributing to the Afghan Digital Citizen Platform! This document provides guidelines for contributing to the project.

## Code of Conduct

### Our Pledge
We are committed to providing a welcoming and inclusive environment for all contributors, regardless of background, identity, or experience level.

### Our Standards
- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check the existing issues to avoid duplicates
2. Collect relevant information (OS, browser, error messages)
3. Create a detailed bug report with steps to reproduce

Bug Report Template:
```markdown
**Description**
A clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What you expected to happen

**Actual Behavior**
What actually happened

**Screenshots**
If applicable

**Environment**
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 90]
- Version: [e.g., 1.0.0]
```

### Suggesting Features

Feature Request Template:
```markdown
**Problem Statement**
Describe the problem this feature would solve

**Proposed Solution**
Describe your proposed solution

**Alternatives Considered**
Other solutions you've considered

**Additional Context**
Any other relevant information
```

### Pull Requests

#### Before Submitting
1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Write or update tests
5. Ensure all tests pass
6. Update documentation
7. Commit your changes (`git commit -m 'feat: add amazing feature'`)
8. Push to your branch (`git push origin feature/amazing-feature`)
9. Open a Pull Request

#### Pull Request Guidelines
- Follow the existing code style
- Write clear commit messages
- Include tests for new features
- Update documentation as needed
- Keep PRs focused on a single feature/fix
- Reference related issues

#### Commit Message Format
We follow the Conventional Commits specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add two-factor authentication
fix(api): resolve database connection timeout
docs(readme): update installation instructions
```

## Development Setup

### Prerequisites
- Node.js 18+
- Python 3.10+
- Docker & Docker Compose
- Git

### Setup Steps
```bash
# Clone your fork
git clone https://github.com/your-username/afghan-digital-platform.git
cd afghan-digital-platform

# Add upstream remote
git remote add upstream https://github.com/original/afghan-digital-platform.git

# Install dependencies
cd backend && pip install -r requirements.txt
cd ../frontend && npm install

# Start development environment
docker-compose up
```

## Coding Standards

### Python (Backend)
- Follow PEP 8
- Use type hints
- Write docstrings for functions and classes
- Maximum line length: 100 characters
- Use Black for formatting
- Use flake8 for linting

Example:
```python
def calculate_age(date_of_birth: str) -> int:
    """
    Calculate age from date of birth.
    
    Args:
        date_of_birth: Date in YYYY-MM-DD format
        
    Returns:
        Age in years
    """
    # Implementation
    pass
```

### TypeScript/JavaScript (Frontend)
- Follow Airbnb style guide
- Use TypeScript for type safety
- Use functional components with hooks
- Maximum line length: 100 characters
- Use ESLint for linting
- Use Prettier for formatting

Example:
```typescript
interface UserProps {
  name: string
  age: number
}

export function UserProfile({ name, age }: UserProps): JSX.Element {
  return (
    <div>
      <h1>{name}</h1>
      <p>Age: {age}</p>
    </div>
  )
}
```

## Testing

### Backend Tests
```bash
cd backend
pytest
pytest --cov=app tests/
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### Writing Tests
- Write unit tests for new functions
- Write integration tests for API endpoints
- Write E2E tests for critical user flows
- Aim for >80% code coverage

## Documentation

### Code Documentation
- Add docstrings to Python functions
- Add JSDoc comments to TypeScript functions
- Document complex algorithms
- Explain non-obvious code

### Project Documentation
- Update README.md for major changes
- Update API documentation
- Add examples for new features
- Keep documentation in sync with code

## Review Process

### What We Look For
- Code quality and style
- Test coverage
- Documentation
- Performance implications
- Security considerations
- Backward compatibility

### Review Timeline
- Initial review: Within 3 days
- Follow-up reviews: Within 2 days
- Merge: After approval from 2 maintainers

## Community

### Communication Channels
- GitHub Issues: Bug reports and feature requests
- GitHub Discussions: General questions and ideas
- Email: contact@afghanplatform.gov.af

### Getting Help
- Check documentation first
- Search existing issues
- Ask in GitHub Discussions
- Contact maintainers

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project website

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

If you have questions about contributing, please:
1. Check this document
2. Search existing issues
3. Open a new issue with the "question" label

Thank you for contributing to the Afghan Digital Citizen Platform! 🇦🇫
