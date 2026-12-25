use std::io;

fn main() {
    let seats = 120;
    let mut found = 0;

    for crossing in 1..=5 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let passengers: i32 = line.trim().parse().unwrap();
        if passengers < seats {
            found = crossing;
            break;
        }
    }

    if found == 0 {
        println!("No free crossing");
    } else {
        println!("First free: crossing {}", found);
    }
}
