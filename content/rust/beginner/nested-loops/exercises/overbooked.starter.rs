use std::io;

fn main() {
    for port in 1..=3 {
        for crossing in 1..=4 {
            let mut line = String::new();
            io::stdin().read_line(&mut line).unwrap();
            let booked: i32 = line.trim().parse().unwrap();
            println!("Port {}, crossing {}: {}", port, crossing, booked);
        }
    }
}
