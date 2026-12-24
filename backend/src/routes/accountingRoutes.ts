import { Router } from 'express';
import {
  computeTrialBalance,
  listAccounts,
  listAuditLogs,
  listJournalEntries,
  postJournalEntry,
  reverseJournalEntry,
} from '../services/accountingEngine';

export const accountingRouter = Router();

accountingRouter.get('/accounts', (req, res) => {
  const businessId = typeof req.query.businessId === 'string' ? req.query.businessId : undefined;
  res.json({ accounts: listAccounts(businessId) });
});

accountingRouter.get('/journal-entries', (req, res) => {
  const businessId = typeof req.query.businessId === 'string' ? req.query.businessId : undefined;
  res.json({ entries: listJournalEntries(businessId) });
});

accountingRouter.post('/journal-entries', (req, res) => {
  try {
    const entry = postJournalEntry(req.body);
    res.status(201).json({ entry });
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Invalid journal entry',
    });
  }
});

accountingRouter.post('/journal-entries/:id/reverse', (req, res) => {
  try {
    const reversal = reverseJournalEntry(
      req.params.id,
      req.body?.actor,
      req.body?.role
    );
    res.status(201).json({ reversal });
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Failed to reverse entry',
    });
  }
});

accountingRouter.get('/trial-balance', (req, res) => {
  const businessId = typeof req.query.businessId === 'string' ? req.query.businessId : undefined;
  res.json(computeTrialBalance(businessId));
});

accountingRouter.get('/audit-logs', (req, res) => {
  const businessId = typeof req.query.businessId === 'string' ? req.query.businessId : undefined;
  res.json({ logs: listAuditLogs(businessId) });
});
