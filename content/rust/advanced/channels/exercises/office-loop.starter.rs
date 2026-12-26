use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let mut received = Vec::new();
    for id in 1..=machines {
        for sale in 1..=3 {
            received.push((id, id * 10 + sale));
        }
    }
    println!("Messages: {}", received.len());
}
