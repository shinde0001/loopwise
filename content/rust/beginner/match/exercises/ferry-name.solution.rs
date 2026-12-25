use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let letter = line.trim();

    let name = match letter {
        "A" => "Lake Queen",
        "B" => "Swift",
        "C" => "Old Ferry",
        "R" => "Rescue boat",
        _ => "Unknown letter",
    };
    println!("{}", name);
}
