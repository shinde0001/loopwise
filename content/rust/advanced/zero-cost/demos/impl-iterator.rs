fn big_fares(fares: &[u32]) -> impl Iterator<Item = u32> + '_ {
    fares.iter().filter(|&&f| f > 100).cloned()
}

fn big_fares_boxed(fares: &[u32]) -> Box<dyn Iterator<Item = u32> + '_> {
    Box::new(fares.iter().filter(|&&f| f > 100).cloned())
}

fn main() {
    let fares = [80, 120, 60, 200];
    let a: Vec<u32> = big_fares(&fares).collect();
    let b: Vec<u32> = big_fares_boxed(&fares).collect();
    println!("{:?} {:?}", a, b);
}
