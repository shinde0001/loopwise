use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: i32 = line.trim().parse().unwrap();

    let order = match wind {
        0..=29 => "Normal crossing",
        30..=49 => "Sail with care",
        50..=150 => "Stay in port",
        _ => "Check the meter",
    };
    println!("Order: {}", order);
}
