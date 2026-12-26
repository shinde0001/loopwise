fn free_seats(seats: u32, on_board: u32) -> u32 {
    if on_board >= seats { 0 } else { seats - on_board }
}

fn check_free_seats() {
    assert_eq!(free_seats(120, 20), 100);
    assert_eq!(free_seats(120, 120), 0);
}

fn main() {
    check_free_seats();
    println!("Checks passed");
}
