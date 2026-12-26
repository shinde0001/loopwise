use std::fs;

fn main() {
    fs::write("report.txt", "Ash Bay: 9 seats\nOld Mill: 8 seats\n").expect("could not write report.txt");
    let back = fs::read_to_string("report.txt").expect("could not read report.txt");
    print!("{}", back);
}
