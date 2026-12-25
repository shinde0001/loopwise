use std::io;

fn main() {
    let tickets = vec![1203, 1187, 1250, 1199, 1301];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wanted: u32 = line.trim().parse().unwrap();

    println!("Looking for {} in {:?}", wanted, tickets);
}
