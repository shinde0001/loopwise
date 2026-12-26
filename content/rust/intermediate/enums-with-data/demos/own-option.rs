enum Maybe {
    Something(u32),
    Nothing,
}

fn seats_of(name: &str) -> Maybe {
    if name == "Swan" {
        Maybe::Something(120)
    } else {
        Maybe::Nothing
    }
}

fn main() {
    for name in vec!["Swan", "Kestrel"] {
        match seats_of(name) {
            Maybe::Something(n) => println!("{}: {} seats", name, n),
            Maybe::Nothing => println!("{}: unknown", name),
        }
    }
}
