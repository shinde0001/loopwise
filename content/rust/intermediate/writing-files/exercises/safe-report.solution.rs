use std::fs;
use std::io;
use std::path::Path;

fn save_report(text: &str) -> io::Result<()> {
    fs::create_dir_all("reports")?;
    fs::write("reports/day.tmp", text)?;
    fs::rename("reports/day.tmp", "reports/day.txt")?;
    Ok(())
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut text = String::new();
    for _ in 0..count {
        text.push_str(&read_line());
        text.push('\n');
    }
    match save_report(&text) {
        Ok(()) => {
            println!("Saved. Half-written file left behind: {}", Path::new("reports/day.tmp").exists());
            print!("{}", fs::read_to_string("reports/day.txt").unwrap());
        }
        Err(e) => println!("Not saved: {}", e),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
