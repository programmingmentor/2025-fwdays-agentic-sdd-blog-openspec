import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { SearchResults } from "@/app/_components/search-results";
import { getAllPosts, searchPosts } from "@/lib/api";

type Props = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function SearchPage(props: Props) {
  const params = await props.searchParams;
  const query = params.q || "";
  const allPosts = getAllPosts();
  const results = searchPosts(query, allPosts);

  return (
    <main>
      <Container>
        <Header />
        <SearchResults posts={results} query={query} />
      </Container>
    </main>
  );
}

