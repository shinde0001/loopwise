#[derive(PartialEq, PartialOrd)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn version(text: &str) -> Version {
    let parts: Vec<u32> = text.split('.').map(|p| p.parse().unwrap()).collect();
    Version { major: parts[0], minor: parts[1], patch: parts[2] }
}

fn caret_allows(wanted: &Version, found: &Version) -> bool {
    found.major == wanted.major && found >= wanted
}

fn main() {
    let wanted = version("1.4.2");
    for text in ["1.4.2", "1.9.0", "1.3.9", "2.0.0"] {
        println!("{} fits ^1.4.2: {}", text, caret_allows(&wanted, &version(text)));
    }
}
