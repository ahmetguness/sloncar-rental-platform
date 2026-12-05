CREATE TABLE "site_visits" (
    "sessionId" UUID NOT NULL,
    "ipHash" VARCHAR(64) NOT NULL,
    CONSTRAINT "site_visits_pkey" PRIMARY KEY ("sessionId")
);
