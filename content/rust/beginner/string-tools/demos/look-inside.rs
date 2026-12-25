fn main() {
    let notice = "Ferry to Old Mill is late";
    println!("{}", notice.contains("late"));
    println!("{}", notice.starts_with("Ferry"));
    println!("{}", notice.ends_with("Mill"));
    println!("{}", notice.replace("late", "on time"));
}
