fn main() {
    let mut total = 0;
    let mut sold = 0;
    let mut record = |fare: u32| {
        total += fare;
        sold += 1;
    };
    record(450);
    record(250);
    record(900);
    println!("{} tickets, {} cents", sold, total);
}
