use std::io;

fn advice(wind: u32, late: Option<u32>) -> String {
    match (wind, late) {
        (40.., _) => String::from("Stay in port"),
        (_, Some(m)) if m > 30 => format!("Call the next port: {} minutes late", m),
        (_, Some(m)) => format!("Sail, {} minutes late", m),
        (_, None) => String::from("Sail"),
    }
}

fn main() {
    let wind: u32 = read_line().parse().unwrap();
    let text = read_line();
    let late = if text == "-" { None } else { Some(text.parse().unwrap()) };
    println!("{}", advice(wind, late));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
