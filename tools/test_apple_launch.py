"""Simulate FrontBoard registration delays without a Mac."""
from subprocess import CalledProcessError, CompletedProcess
from unittest import TestCase, main
from unittest.mock import Mock, patch
from contextlib import redirect_stderr, redirect_stdout
import io
import apple


class AppRegistration(TestCase):
    missing = CompletedProcess([], 1, "", 'NotFound ("Application is unknown to FrontBoard")')
    started = CompletedProcess([], 0, "test.app: 321\n", "")

    def launch(self, responses):
        with patch.object(apple.subprocess, "run", side_effect=responses) as run, \
                patch.object(apple.time, "sleep") as pause, \
                redirect_stderr(io.StringIO()), redirect_stdout(io.StringIO()):
            self.run_calls, self.sleeps = run, pause
            return apple.launch_installed("sim", "test.app")

    def test_ready(self):
        self.assertEqual(self.launch([self.started]), "test.app: 321")
        self.sleeps.assert_not_called()

    def test_registration_delay(self):
        self.assertEqual(self.launch([self.missing] * 2 + [self.started]), "test.app: 321")
        self.assertEqual(self.run_calls.call_count, 3)
        self.assertEqual(self.sleeps.call_count, 2)

    def test_unrelated_failure(self):
        with self.assertRaises(CalledProcessError):
            self.launch([CompletedProcess([], 1, "", "Application crashed"), self.started])
        self.assertEqual(self.run_calls.call_count, 1)

    def test_permanent_failure(self):
        with self.assertRaises(CalledProcessError):
            self.launch([self.missing] * 5 + [self.started])
        self.assertEqual(self.run_calls.call_count, 5)


class ProbeLifecycle(TestCase):
    def test_running(self):
        with patch.object(apple.os, "kill") as check:
            apple.probe_alive(321, Mock(), "Maree")
            check.assert_called_once_with(321, 0)

    def test_crash_before_report(self):
        report = Mock()
        report.exists.return_value = False
        with patch.object(apple.os, "kill", side_effect=ProcessLookupError):
            with self.assertRaisesRegex(RuntimeError, "Maree exited.*321"):
                apple.probe_alive(321, report, "Maree")

    def test_report_completed_between_polls(self):
        report = Mock()
        report.exists.return_value = True
        with patch.object(apple.os, "kill", side_effect=ProcessLookupError):
            apple.probe_alive(321, report, "Maree")


if __name__ == "__main__":
    main()
