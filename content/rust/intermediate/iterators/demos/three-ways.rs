fn main() {
    let mut fares = vec![450, 250, 900];

    for f in fares.iter() {
        println!("Look: {}", f);
    }

    for f in fares.iter_mut() {
        *f += 50;
    }
    println!("After the raise: {:?}", fares);

    for f in fares.into_iter() {
        println!("Taken: {}", f);
    }
}
