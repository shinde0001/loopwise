use std::io;

fn late<'a>(rows: &'a [(String, u32)]) -> impl Iterator<Item = &'a str> + 'a {
    rows.iter().filter(|r| r.1 >= 15).map(|r| r.0.as_str())
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut rows: Vec<(String, u32)> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        rows.push((String::from(parts[0]), parts[1].parse().unwrap()));
    }

    let mut count = 0;
    for name in late(&rows) {
        println!("late: {}", name);
        count += 1;
    }
    println!("{} of {} are late", count, rows.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
