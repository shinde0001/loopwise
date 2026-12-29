fn main() {
    // The queue at the ticket window, in minutes, for six days.
    let queue = [4.0_f64, 8.0, 5.0, 9.0, 4.0, 6.0];
    let mut with_tomorrow = 0.0;
    let mut honest = 0.0;
    for day in 1..5 {
        let around = (queue[day - 1] + queue[day] + queue[day + 1]) / 3.0;
        let before = queue[day - 1];
        with_tomorrow += (around - queue[day]).abs();
        honest += (before - queue[day]).abs();
    }
    println!("mean of three days, the day itself inside: wrong by {:.2} minutes", with_tomorrow / 4.0);
    println!("only the day before:                       wrong by {:.2} minutes", honest / 4.0);
}
