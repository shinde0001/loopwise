use std::io;

fn late<'a>(rows: &'a [(String, u32)]) -> Vec<&'a str> {
    let mut names = Vec::new();
    for r in rows {
        if r.1 >= 15 {
            names.push(r.0.as_str());
        }
    }
    names
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut rows: Vec<(String, u32)> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        rows.push((String::from(parts[0]), parts[1].parse().unwrap()));
    }

    // Change `late` so that it gives back an iterator (no Vec), then print the names.
    println!("{} rows, {} late", rows.len(), late(&rows).len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
