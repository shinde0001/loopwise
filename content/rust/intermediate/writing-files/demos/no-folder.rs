use std::fs;

fn main() {
    match fs::write("reports/today.txt", "9 seats\n") {
        Ok(()) => println!("written"),
        Err(e) => println!("First try: {}", e),
    }
    fs::create_dir_all("reports").unwrap();
    match fs::write("reports/today.txt", "9 seats\n") {
        Ok(()) => println!("Second try: written"),
        Err(e) => println!("Second try: {}", e),
    }
}
