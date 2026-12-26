fn seats_of(name: &str) -> u32 {
    match name {
        "Swan" => 120,
        "Gull" => 40,
        _ => panic!("unknown ferry {}", name),
    }
}

fn main() {
    println!("{}", seats_of("Swan"));
    println!("{}", seats_of("Gull"));
}
