use std::io;

fn main() {
    let seats: u32 = 120;
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let booked: u32 = line.trim().parse().expect("not a whole number");
    println!("Free seats: {}", seats.saturating_sub(booked));
    println!("Waiting: {}", booked.saturating_sub(seats));
}
