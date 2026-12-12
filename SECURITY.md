# Reporting a security issue

Use [GitHub’s private reporting form](https://github.com/jonasdesouzajr-maker/matchapp-ai/security/advisories/new) for issues affecting this web companion or the local Python companion. If the form is unavailable, contact [support@matchapp.tv](mailto:support@matchapp.tv).

Include the affected build, browser and operating system, the impact you observed and the steps needed to reproduce it with test data. Keep reports out of public issues. Remove tokens, private conversations, voice recordings and identifying account data before attaching logs or screenshots.

## Local development

Run the Python companion on loopback and keep the development server on a trusted network. Treat every `VITE_` value as public. Use a disposable database for local migrations and leave `DATABASE_URL` unset during routine build checks.
