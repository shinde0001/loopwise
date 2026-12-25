use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: i32 = line.trim().parse().unwrap();

    let order = match wind {
        0..=29 => "Normal crossing",
        _ => "Stay in port",
    };
    println!("Order: {}", order);
}
