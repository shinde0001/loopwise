fn main() {
    // A sailing is (crossing minutes, passengers). The spread of the minutes is 2, of the passengers 1000.
    let (a_m, a_p) = (28.0_f64, 1000.0_f64);
    let (b_m, b_p) = (32.0_f64, 1000.0_f64);
    let (c_m, c_p) = (28.0_f64, 1100.0_f64);
    println!("raw:    A to B {}, A to C {}", (b_m - a_m).hypot(b_p - a_p), (c_m - a_m).hypot(c_p - a_p));
    println!(
        "scaled: A to B {}, A to C {}",
        ((b_m - a_m) / 2.0).hypot((b_p - a_p) / 1000.0),
        ((c_m - a_m) / 2.0).hypot((c_p - a_p) / 1000.0)
    );
}
