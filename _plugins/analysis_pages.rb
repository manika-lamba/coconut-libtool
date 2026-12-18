# Makes one page per analysis in _data/analyses.yml, at /analyses/<slug>, so adding an
# analysis to the data file is all it takes to give it a page. Runs on `jekyll build` and
# `jekyll serve`, and in the GitHub Actions build (.github/workflows/pages.yml).
module Coconut
  class AnalysisPages < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      Array(site.data["analyses"]).each do |a|
        a["slug"] ||= Jekyll::Utils.slugify(a["name"])
        page = Jekyll::PageWithoutAFile.new(site, site.source, "analyses", "#{a["slug"]}.html")
        page.data.merge!(
          "layout" => "page",
          "title" => "#{a["name"]} · Coconut Libtool",
          "description" => a["lead"],
          "permalink" => "/analyses/#{a["slug"]}",
          "nav" => "analyses",
          "eyebrow" => "Analyses",
          "heading" => a["name"],
          "lead" => a["lead"],
          "analysis" => a["name"],
          "head_links" => [
            { "label" => "Open the app", "url" => "/start-analyzing", "button" => true },
            { "label" => "Example files", "url" => "/sample-files" },
          ],
        )
        page.content = "{% include analysis.html %}\n"
        site.pages << page
      end
    end
  end
end
