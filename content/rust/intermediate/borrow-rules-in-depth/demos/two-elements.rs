fn main() {
    let mut trips = vec![120, 45, 210];
    let a = &mut trips[0];
    let b = &mut trips[2];
    *a -= 20;
    *b += 20;
    println!("{:?}", trips);
}
