package github

import (
	"testing"
	"time"

	"github.com/ghchinoy/repotographer/internal/model"
)

func TestParseCutoff(t *testing.T) {
	now := time.Date(2026, 11, 30, 12, 0, 0, 0, time.UTC)

	tests := []struct {
		name    string
		since   string
		maxAge  string
		want    time.Time
		wantErr bool
	}{
		{name: "none", want: time.Time{}},
		{name: "since_date", since: "2024-01-15", want: time.Date(2024, 1, 15, 0, 0, 0, 0, time.UTC)},
		{name: "since_rfc3339", since: "2025-06-01T08:30:00Z", want: time.Date(2025, 6, 1, 8, 30, 0, 0, time.UTC)},
		{name: "max_age_years", maxAge: "3y", want: time.Date(2023, 11, 30, 12, 0, 0, 0, time.UTC)},
		{name: "max_age_months", maxAge: "6m", want: time.Date(2026, 5, 30, 12, 0, 0, 0, time.UTC)},
		{name: "max_age_days", maxAge: "30d", want: time.Date(2026, 10, 31, 12, 0, 0, 0, time.UTC)},
		{name: "max_age_weeks", maxAge: "2w", want: time.Date(2026, 11, 16, 12, 0, 0, 0, time.UTC)},
		{name: "mutually_exclusive", since: "2024-01-01", maxAge: "2y", wantErr: true},
		{name: "invalid_since", since: "not-a-date", wantErr: true},
		{name: "invalid_max_age", maxAge: "abc", wantErr: true},
		{name: "zero_max_age", maxAge: "0y", wantErr: true},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := ParseCutoff(tc.since, tc.maxAge, now)
			if (err != nil) != tc.wantErr {
				t.Fatalf("ParseCutoff(%q, %q) error = %v, wantErr %v", tc.since, tc.maxAge, err, tc.wantErr)
			}
			if !tc.wantErr && !got.Equal(tc.want) {
				t.Errorf("ParseCutoff(%q, %q) = %v, want %v", tc.since, tc.maxAge, got, tc.want)
			}
		})
	}
}

func TestFilterRepos(t *testing.T) {
	cutoff := time.Date(2023, 11, 30, 0, 0, 0, 0, time.UTC)
	recent := time.Date(2026, 5, 1, 0, 0, 0, 0, time.UTC)
	old := time.Date(2019, 3, 1, 0, 0, 0, 0, time.UTC)

	repos := []model.Repo{
		{Name: "active-app", NameWithOwner: "ghchinoy/active-app", PushedAt: &recent},
		{Name: "legacy-pinned", NameWithOwner: "ghchinoy/legacy-pinned", PushedAt: &old},
		{Name: "legacy-dropped", NameWithOwner: "ghchinoy/legacy-dropped", PushedAt: &old},
		{Name: "created-only", NameWithOwner: "ghchinoy/created-only", CreatedAt: &recent},
	}

	got := FilterRepos(repos, cutoff, []string{"Legacy-Pinned"})
	if len(got) != 3 {
		t.Fatalf("FilterRepos(4 repos, cutoff, [Legacy-Pinned]) len = %d, want 3", len(got))
	}

	names := map[string]bool{}
	for _, r := range got {
		names[r.Name] = true
	}
	if !names["active-app"] || !names["legacy-pinned"] || !names["created-only"] || names["legacy-dropped"] {
		t.Errorf("FilterRepos(4 repos, cutoff, [Legacy-Pinned]) kept %v, want active-app, legacy-pinned, created-only", names)
	}
}
