#[derive(PartialEq, PartialOrd)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn caret_allows(wanted: &Version, found: &Version) -> bool {
    if wanted.major > 0 {
        found.major == wanted.major && found >= wanted
    } else if wanted.minor > 0 {
        found.major == 0 && found.minor == wanted.minor && found >= wanted
    } else {
        found == wanted
    }
}

fn main() {
    let wanted = Version { major: 0, minor: 8, patch: 1 };
    let tries = [(0, 8, 5), (0, 9, 0), (0, 8, 0)];
    for (major, minor, patch) in tries {
        let found = Version { major, minor, patch };
        println!("{}.{}.{} fits ^0.8.1: {}", major, minor, patch, caret_allows(&wanted, &found));
    }
}
