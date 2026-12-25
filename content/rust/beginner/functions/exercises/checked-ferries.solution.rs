fn main() {
    for ferry in 1..=3 {
        println!("Ferry {}", ferry);
        check_list();
    }
    all_clear();
}

fn check_list() {
    println!("  doors: closed");
    println!("  radio: on");
}

fn all_clear() {
    line();
    println!("All ferries checked");
    line();
}

fn line() {
    println!("-------------------");
}
