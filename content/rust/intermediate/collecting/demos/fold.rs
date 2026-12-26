fn main() {
    let fares = vec![450, 250, 900];
    let total = fares.iter().fold(0, |sum, f| sum + f);
    let longest = ["Ash Bay", "Reed Point", "Old Mill"].iter().fold("", |best, p| if p.len() > best.len() { p } else { best });
    println!("{} {}", total, longest);
}
