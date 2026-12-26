fn main() {
    let ports = vec!["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
    println!("{:?}", &ports[1..3]);
    println!("{:?}", &ports[..2]);
    println!("{:?}", &ports[3..]);
    println!("{}", ports[1..].len());
    println!("{:?} {:?}", ports[2..].first(), ports[..2].last());
}
