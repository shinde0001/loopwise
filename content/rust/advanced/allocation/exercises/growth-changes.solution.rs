use std::io;

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut seats: Vec<u32> = Vec::new();
    let mut changes = 0;
    let mut room = seats.capacity();
    for i in 0..n {
        seats.push(i);
        if seats.capacity() != room {
            room = seats.capacity();
            changes += 1;
        }
    }
    println!("{} pushes, capacity changed {} times", n, changes);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
