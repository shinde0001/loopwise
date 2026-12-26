#[derive(PartialEq, PartialOrd)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn tilde_allows(wanted: &Version, found: &Version) -> bool {
    found.major == wanted.major && found.minor == wanted.minor && found >= wanted
}

fn main() {
    let wanted = Version { major: 1, minor: 4, patch: 2 };
    let found = Version { major: 1, minor: 4, patch: 9 };
    println!("1.4.9 fits ~1.4.2: {}", tilde_allows(&wanted, &found));
}
