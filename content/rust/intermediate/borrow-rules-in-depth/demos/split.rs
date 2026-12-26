fn main() {
    let mut trips = vec![120, 45, 210];
    let (left, right) = trips.split_at_mut(2);
    let a = &mut left[0];
    let b = &mut right[0];
    *a -= 20;
    *b += 20;
    println!("{:?}", trips);
}
