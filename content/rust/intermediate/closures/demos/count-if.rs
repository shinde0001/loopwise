fn count_if(trips: &[u32], test: impl Fn(u32) -> bool) -> usize {
    let mut n = 0;
    for p in trips {
        if test(*p) {
            n += 1;
        }
    }
    n
}

fn main() {
    let trips = vec![120, 4, 210, 98, 7];
    let limit = 100;
    println!("Busy: {}", count_if(&trips, |p| p > limit));
    println!("Nearly empty: {}", count_if(&trips, |p| p < 10));
}
