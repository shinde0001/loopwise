use std::io;

fn main() {
    let n: u32 = read_line().parse().unwrap();
    let mut seats: Vec<u32> = Vec::new();
    let mut seen: Vec<String> = Vec::new();
    for i in 0..n {
        seats.push(i);
        let room = seats.capacity().to_string();
        if seen.last() != Some(&room) {
            seen.push(room);
        }
    }
    println!("{}", seen.join(" "));

    let mut planned: Vec<u32> = Vec::with_capacity(n as usize);
    let room = planned.capacity();
    let mut changes = 0;
    for i in 0..n {
        planned.push(i);
        if planned.capacity() != room {
            changes += 1;
        }
    }
    println!("with_capacity({}): {} changes", n, changes);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
