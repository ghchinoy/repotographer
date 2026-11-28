package github

import (
	"testing"
)

func TestValidateOwner(t *testing.T) {
	tests := []struct {
		name    string
		owner   string
		wantErr bool
	}{
		{name: "simple_user", owner: "octocat", wantErr: false},
		{name: "single_char", owner: "a", wantErr: false},
		{name: "hyphenated_org", owner: "google-cloud", wantErr: false},
		{name: "empty", owner: "", wantErr: true},
		{name: "leading_hyphen_flag", owner: "--json", wantErr: true},
		{name: "short_flag", owner: "-R", wantErr: true},
		{name: "trailing_hyphen", owner: "octocat-", wantErr: true},
		{name: "path_traversal", owner: "../etc", wantErr: true},
		{name: "shell_metachar", owner: "octocat;id", wantErr: true},
		{name: "whitespace", owner: "octo cat", wantErr: true},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			err := ValidateOwner(tc.owner)
			if (err != nil) != tc.wantErr {
				t.Errorf("ValidateOwner(%q) error = %v, wantErr %v", tc.owner, err, tc.wantErr)
			}
		})
	}
}

func TestFetchRepos_RejectsInvalidOwner(t *testing.T) {
	_, err := FetchRepos(FetchOptions{Owner: "--json"})
	if err == nil {
		t.Fatalf("FetchRepos(Owner=%q) succeeded, want validation error", "--json")
	}
}
