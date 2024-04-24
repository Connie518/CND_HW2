# Testing Lab

## 上課簡報

https://hackmd.io/@yubintw/testing?fbclid=IwZXh0bgNhZW0CMTAAAR3MafTXxQEnaZlO-GfGkpBMDwSAc-S32KbISthWiOWa5_HxJcuymY_NoKc_aem_AWqHpfzvqs5MVzOGNrmZuguDcsPdcedm-cwKL0l0x2GEeZ6AisUHcz9cWTYF0XkeFeZBgpNcwsnV8upxPw1hfRw8#/

## Backend

Fastify Server

### Set your environment variable

```
cd backend
cp .env.sample .env
```

### Development

Run a mongo container
```
docker run -d -p 27017:27017 mongo
```

Install dependencies
```
npm install
```

Start development mode
```
npm run dev
```

### Run the test

```
npm run test
```

## Frontend

React (by vite)

### Development

Install dependencies
```
npm install
```

Start development mode
```
cd frontend
npm run dev
```

Visit
http://localhost:5173

### Run cypress test

```
npm run cy:test
```
