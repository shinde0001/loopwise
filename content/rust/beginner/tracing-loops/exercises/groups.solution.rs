use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let mut free: i32 = line.trim().parse().unwrap();
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let group: i32 = line.trim().parse().unwrap();

    let mut groups = 0;
    while free >= group {
        free -= group;
        groups += 1;
    }
    println!("Groups: {}", groups);
    println!("Seats left: {}", free);
}
