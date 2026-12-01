# Node.js Checkpoint

A beginner-friendly solution for the five Node.js exercises.

## Requirements

- Node.js LTS
- npm

Check your installation:

```bash
node -v
npm -v
```

## Install dependencies

```bash
npm install generate-password nodemailer dotenv
```

## Run the exercises

```bash
npm run hello
npm run server
npm run create-file
npm run read-file
npm run password
```

For the server, open http://localhost:3000 in your browser. Stop it with Ctrl+C in the terminal.

Run `npm run create-file` before `npm run read-file`.

## Email exercise

1. Copy `.env.example` to a new file named `.env`.
2. Fill in your Gmail address, a Gmail App Password, and the destination email address.
3. Run `npm run email`.

For Gmail, an App Password requires 2-Step Verification. Do not use your normal Gmail password. Never commit `.env` to GitHub; `.gitignore` excludes it.

## Note about exercise 3

The assignment says to create `welcome.txt` but later says to read `hello.txt`. This project consistently uses `welcome.txt` for both operations. If your instructor specifically requires `hello.txt`, change the filename in both `create-file.js` and `read-file.js`.
