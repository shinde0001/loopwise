fn main() {
    for late in vec![Some(45), Some(10), None] {
        match late {
            Some(m) if m > 30 => println!("{}: call the next port", m),
            Some(m) => println!("{}: only tell the passengers", m),
            None => println!("on time"),
        }
    }
}
