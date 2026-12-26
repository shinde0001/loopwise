#[derive(PartialEq, PartialOrd)]
struct Version {
    major: u32,
    minor: u32,
    patch: u32,
}

fn main() {
    let a = Version { major: 1, minor: 10, patch: 0 };
    let b = Version { major: 1, minor: 9, patch: 7 };
    println!("1.10.0 is newer than 1.9.7: {}", a > b);
    println!("As text, \"1.10.0\" > \"1.9.7\": {}", "1.10.0" > "1.9.7");
}
