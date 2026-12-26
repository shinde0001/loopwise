use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut timetable: Vec<(u32, String)> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        timetable.push((parts[0].parse().unwrap(), String::from(parts[1])));
    }
    let window = read_line();
    let ends: Vec<&str> = window.split(' ').collect();
    let from: u32 = ends[0].parse().unwrap();
    let to: u32 = ends[1].parse().unwrap();

    // Print the departures from `from` to `to` (both included), earliest first, or `none`.
    println!("{} departures, from {} to {}", timetable.len(), from, to);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
