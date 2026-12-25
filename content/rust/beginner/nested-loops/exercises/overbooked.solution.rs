use std::io;

fn main() {
    let seats = 120;
    let mut found = false;
    'ports: for port in 1..=3 {
        for crossing in 1..=4 {
            let mut line = String::new();
            io::stdin().read_line(&mut line).unwrap();
            let booked: i32 = line.trim().parse().unwrap();
            if booked > seats {
                println!("Overbooked: port {}, crossing {}", port, crossing);
                found = true;
                break 'ports;
            }
        }
    }
    if !found {
        println!("All fine");
    }
}
