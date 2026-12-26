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
    let wanted = version(&wanted_text);
    let count: u32 = read_line().parse().unwrap();
    let mut best: Option<(Version, String)> = None;
    for _ in 0..count {
        let text = read_line();
        let found = version(&text);
        if !caret_allows(&wanted, &found) {
            continue;
        }
        let newer = match &best {
            Some((b, _)) => found > *b,
            None => true,
        };
        if newer {
            best = Some((found, text));
        }
    }
    match best {
        Some((_, text)) => println!("Cargo.lock gets {}", text),
        None => println!("No version fits ^{}", wanted_text),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
