use std::io;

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
    if wanted.major > 0 {
        found.major == wanted.major && found >= wanted
    } else if wanted.minor > 0 {
        found.major == 0 && found.minor == wanted.minor && found >= wanted
    } else {
        found == wanted
    }
}

fn main() {
    let wanted_text = read_line();
    let count: u32 = read_line().parse().unwrap();
    for _ in 0..count {
        let text = read_line();
        println!("{}: {}", text, caret_allows(&version(&wanted_text), &version(&text)));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
