use std::io::Read;

// A good row has exactly 5 characters, each one `#` or `.`.
fn good_row(row: &str) -> bool {
    row.len() == 5 && row.chars().all(|c| c == '#' || c == '.')
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let rows: Vec<&str> = text.lines().collect();
    if rows.len() == 5 && rows.iter().all(|row| good_row(row)) {
        let ink: usize = rows.iter().map(|row| row.matches('#').count()).sum();
        println!("good, {} pixels of ink", ink);
    } else {
        println!("refused");
    }
}
