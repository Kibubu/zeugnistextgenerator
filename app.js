const RATINGS = [
  { key: "positiv" },
  { key: "neutral" },
  { key: "negativ" },
];

const CATEGORY_ORDER = [
  "Umgang_mit_Mitschuelern",
  "Teamfaehigkeit",
  "Konfliktverhalten",
  "Ruecksichtnahme_und_Empathie",
  "Fairness_und_Regeln",
  "Kommunikationsverhalten",
];

const CATEGORIES_BASE64 =
  "ewogICJVbWdhbmdfbWl0X01pdHNjaHVlbGVybiI6IHsKICAgICJwb3NpdGl2IjogWwogICAgICAiZnJldW5kbGljaCIsCiAgICAgICJyZXNwZWt0dm9sbCIsCiAgICAgICJ3ZXJ0c2Now6R0emVuZCIsCiAgICAgICJoaWxmc2JlcmVpdCIsCiAgICAgICJ6dWdld2FuZHQiLAogICAgICAiaMO2ZmxpY2giLAogICAgICAib2ZmZW4iLAogICAgICAiaGVyemxpY2giLAogICAgICAia29udGFrdGZyZXVkaWciLAogICAgICAia29sbGVnaWFsIiwKICAgICAgImthbWVyYWRzY2hhZnRsaWNoIiwKICAgICAgInRvbGVyYW50IiwKICAgICAgImlua2x1c2l2IiwKICAgICAgInLDvGNrc2ljaHRzdm9sbCIsCiAgICAgICJha3plcHRpZXJlbmQiLAogICAgICAidmVyYmluZGxpY2giLAogICAgICAid29obHdvbGxlbmQiLAogICAgICAidW50ZXJzdMO8dHplbmQiLAogICAgICAiYXVmZ2VzY2hsb3NzZW4iLAogICAgICAic29saWRhcmlzY2giCiAgICBdLAogICAgIm5ldXRyYWwiOiBbCiAgICAgICJ6dXLDvGNraGFsdGVuZCIsCiAgICAgICJydWhpZyIsCiAgICAgICJ2b3JzaWNodGlnIiwKICAgICAgImJlb2JhY2h0ZW5kIiwKICAgICAgImRpc3RhbnppZXJ0IiwKICAgICAgInNlbGVrdGl2IiwKICAgICAgIndlY2hzZWxoYWZ0IiwKICAgICAgInNpdHVhdGl2IGZyZXVuZGxpY2giLAogICAgICAiYWJ3YXJ0ZW5kIiwKICAgICAgImFuZ2VwYXNzdCIsCiAgICAgICJ1bmF1ZmbDpGxsaWciLAogICAgICAicmVzZXJ2aWVydCIsCiAgICAgICJzYWNobGljaCIsCiAgICAgICJuw7xjaHRlcm4iLAogICAgICAia29udGFrdGFybSIsCiAgICAgICJpbnRyb3ZlcnRpZXJ0IiwKICAgICAgInNjaHdhbmtlbmQiLAogICAgICAiZ2VsZWdlbnRsaWNoIHp1Z2V3YW5kdCIsCiAgICAgICJiZWRpbmd0IG9mZmVuIiwKICAgICAgInBhc3NpdiIKICAgIF0sCiAgICAibmVnYXRpdiI6IFsKICAgICAgInJlc3Bla3Rsb3MiLAogICAgICAiYWJ3ZWlzZW5kIiwKICAgICAgImF1c2dyZW56ZW5kIiwKICAgICAgInByb3ZvemllcmVuZCIsCiAgICAgICJoZXJhYmxhc3NlbmQiLAogICAgICAidmVybGV0emVuZCIsCiAgICAgICJ1bmZyZXVuZGxpY2giLAogICAgICAiZ3JvYiIsCiAgICAgICJkaXN0YW56aWVyZW5kIiwKICAgICAgImZlaW5kc2VsaWciLAogICAgICAiYWJ3ZXJ0ZW5kIiwKICAgICAgImFibGVobmVuZCIsCiAgICAgICJzcMO2dHRpc2NoIiwKICAgICAgImdlaMOkc3NpZyIsCiAgICAgICJkb21pbmFudC1hYndlcnRlbmQiLAogICAgICAia2FsdCIsCiAgICAgICJpbnRvbGVyYW50IiwKICAgICAgInVuaMO2ZmxpY2giLAogICAgICAia3LDpG5rZW5kIiwKICAgICAgIsO8YmVyZ3JpZmZpZyIKICAgIF0KICB9LAogICJUZWFtZmFlaGlna2VpdCI6IHsKICAgICJwb3NpdGl2IjogWwogICAgICAidGVhbWbDpGhpZyIsCiAgICAgICJrb29wZXJhdGl2IiwKICAgICAgImludGVncmF0aXYiLAogICAgICAidW50ZXJzdMO8dHplbmQiLAogICAgICAibWl0emllaGVuZCIsCiAgICAgICJ2ZXJiaW5kZW5kIiwKICAgICAgInp1dmVybMOkc3NpZyBpbiBHcnVwcGVuIiwKICAgICAgImdlbWVpbnNjaGFmdGxpY2giLAogICAgICAiYWJzdGltbWVuZCIsCiAgICAgICJrb25zdHJ1a3RpdiIsCiAgICAgICJ0cmFnZW5kIiwKICAgICAgIm1vdGl2aWVyZW5kIiwKICAgICAgImVpbmJpbmRlbmQiLAogICAgICAiYXVzZ2xlaWNoZW5kIiwKICAgICAgImtvbGxlZ2lhbCBhcmJlaXRlbmQiLAogICAgICAiZmxleGliZWwgaW4gR3J1cHBlbiIsCiAgICAgICJ2ZXJhbnR3b3J0dW5nc2Jld3Vzc3QiLAogICAgICAicGFydGl6aXBhdGl2IiwKICAgICAgImdydXBwZW5zdMOkcmtlbmQiLAogICAgICAiaGlsZnNiZXJlaXQgaW0gVGVhbSIKICAgIF0sCiAgICAibmV1dHJhbCI6IFsKICAgICAgIm1pdGFyYmVpdGVuZCIsCiAgICAgICJhbnBhc3NlbmQiLAogICAgICAienVyw7xja2hhbHRlbmQgaW0gVGVhbSIsCiAgICAgICJiZW9iYWNodGVuZCIsCiAgICAgICJnZWxlZ2VudGxpY2ggZWluYnJpbmdlbmQiLAogICAgICAic2l0dWF0aW9uc2FiaMOkbmdpZyIsCiAgICAgICJwYXNzaXYgYmV0ZWlsaWd0IiwKICAgICAgImFid2FydGVuZCIsCiAgICAgICJzdGlsbCBtaXR3aXJrZW5kIiwKICAgICAgInVuc2ljaGVyIGltIFRlYW0iLAogICAgICAid2VjaHNlbGhhZnQgZW5nYWdpZXJ0IiwKICAgICAgIm1vZGVyYXQgYmV0ZWlsaWd0IiwKICAgICAgInJlYWdpZXJlbmQgc3RhdHQgaW5pdGlpZXJlbmQiLAogICAgICAidGVpbG5laG1lbmQiLAogICAgICAic2VsZWt0aXYga29vcGVyYXRpdiIsCiAgICAgICJiZWdyZW56dCBha3RpdiIsCiAgICAgICJ2b3JzaWNodGlnIGVpbmJyaW5nZW5kIiwKICAgICAgImFuZ2VwYXNzdCBoYW5kZWxuZCIsCiAgICAgICJyYW5kc3TDpG5kaWcgYmV0ZWlsaWd0IiwKICAgICAgIndlbmlnIGbDvGhyZW5kIgogICAgXSwKICAgICJuZWdhdGl2IjogWwogICAgICAidW5rb29wZXJhdGl2IiwKICAgICAgImRvbWluYW50IiwKICAgICAgImJlc3RpbW1lbmQiLAogICAgICAiYXVzc2NobGllw59lbmQiLAogICAgICAicXVlcnN0ZWxsZW5kIiwKICAgICAgImJsb2NraWVyZW5kIiwKICAgICAgImVnb2lzdGlzY2giLAogICAgICAiZ3J1cHBlbnN0w7ZyZW5kIiwKICAgICAgIm5pY2h0IGludGVncmllcmVuZCIsCiAgICAgICJ2ZXJlaW5uYWhtZW5kIiwKICAgICAgInLDvGNrc2ljaHRzbG9zIGltIFRlYW0iLAogICAgICAia29uZmxpa3Rmw7ZyZGVybmQiLAogICAgICAia29udHJvbGxpZXJlbmQiLAogICAgICAiYWJncmVuemVuZCIsCiAgICAgICJ2ZXJ3ZWlnZXJuZCIsCiAgICAgICJkZXN0cnVrdGl2IiwKICAgICAgIm5pY2h0IHRlYW1mw6RoaWciLAogICAgICAiw7xiZXJnZWhlbmQiLAogICAgICAidW50ZXJkcsO8Y2tlbmQiLAogICAgICAiaXNvbGllcmVuZCIKICAgIF0KICB9LAogICJLb25mbGlrdHZlcmhhbHRlbiI6IHsKICAgICJwb3NpdGl2IjogWwogICAgICAiZnJpZWRsaWNoIiwKICAgICAgImRlZXNrYWxpZXJlbmQiLAogICAgICAibMO2c3VuZ3NvcmllbnRpZXJ0IiwKICAgICAgImF1c2dsZWljaGVuZCIsCiAgICAgICJzY2hsaWNodGVuZCIsCiAgICAgICJ2ZXJtaXR0ZWxuZCIsCiAgICAgICJyZWZsZWt0aWVydCIsCiAgICAgICJrb250cm9sbGllcnQiLAogICAgICAicnVoaWcgYmxlaWJlbmQiLAogICAgICAiZmFpciBrbMOkcmVuZCIsCiAgICAgICJiZXNvbm5lbiIsCiAgICAgICJkaXBsb21hdGlzY2giLAogICAgICAic2VsYnN0cmVndWxpZXJlbmQiLAogICAgICAidmVyc3TDpG5kbmlzdm9sbCIsCiAgICAgICJrb21wcm9taXNzYmVyZWl0IiwKICAgICAgImtvbmZsaWt0bMO2c2VuZCIsCiAgICAgICJrbMOkcmVuZCIsCiAgICAgICJnZWR1bGRpZyIsCiAgICAgICJzYWNobGljaCBibGVpYmVuZCIsCiAgICAgICJ2ZXJhbnR3b3J0dW5nc3ZvbGwiCiAgICBdLAogICAgIm5ldXRyYWwiOiBbCiAgICAgICJrbMOkcnVuZ3NiZXJlaXQiLAogICAgICAiZGlyZWt0IiwKICAgICAgInNpdHVhdGlvbnNhYmjDpG5naWciLAogICAgICAid2VjaHNlbGhhZnQiLAogICAgICAiZ2VsZWdlbnRsaWNoIGltcHVsc2l2IiwKICAgICAgInJlYWdpZXJlbmQiLAogICAgICAidW5zaWNoZXIgaW0gS29uZmxpa3QiLAogICAgICAiYWJ3YXJ0ZW5kIiwKICAgICAgInRlaWxzIGtsw6RyZW5kIHRlaWxzIHZlcm1laWRlbmQiLAogICAgICAic2Nod2Fua2VuZCIsCiAgICAgICJ6dXLDvGNremllaGVuZCIsCiAgICAgICJ2b3JzaWNodGlnIiwKICAgICAgImRlZmVuc2l2IiwKICAgICAgImF1c3dlaWNoZW5kIiwKICAgICAgInZlcmhhbHRlbiByZWFnaWVyZW5kIiwKICAgICAgInBhc3NpdiBpbSBLb25mbGlrdCIsCiAgICAgICJhYmjDpG5naWcgdm9uIEFubGVpdHVuZyIsCiAgICAgICJ1bmVudHNjaGxvc3NlbiIsCiAgICAgICJ6w7ZnZXJsaWNoIiwKICAgICAgInZlcm1laWRlbmQiCiAgICBdLAogICAgIm5lZ2F0aXYiOiBbCiAgICAgICJzdHJlaXRsdXN0aWciLAogICAgICAiaW1wdWxzaXYiLAogICAgICAiYWdncmVzc2l2IiwKICAgICAgIm5hY2h0cmFnZW5kIiwKICAgICAgImVza2FsaWVyZW5kIiwKICAgICAgInJlaXpiYXIiLAogICAgICAiaGl0emlnIiwKICAgICAgInByb3ZvemllcmVuZCIsCiAgICAgICJrb25mcm9udGF0aXYiLAogICAgICAidW5laW5zaWNodGlnIiwKICAgICAgInNjaG5lbGwgd8O8dGVuZCIsCiAgICAgICJsYXV0c3RhcmsiLAogICAgICAic2Nod2luZ3Qgc2NobmVsbCBkaWUgRmF1c3QiLAogICAgICAidmVybGV0emVuZCIsCiAgICAgICJyYWNoc8O8Y2h0aWciLAogICAgICAic3R1ciIsCiAgICAgICJrb25mbGlrdGbDtnJkZXJuZCIsCiAgICAgICLDvGJlcnJlYWt0aXYiLAogICAgICAiYXVmYnJhdXNlbmQiLAogICAgICAidW5mYWlyIHN0cmVpdGVuZCIKICAgIF0KICB9LAogICJSdWVja3NpY2h0bmFobWVfdW5kX0VtcGF0aGllIjogewogICAgInBvc2l0aXYiOiBbCiAgICAgICJlbXBhdGhpc2NoIiwKICAgICAgInLDvGNrc2ljaHRzdm9sbCIsCiAgICAgICJlaW5mw7xobHNhbSIsCiAgICAgICJmw7xyc29yZ2xpY2giLAogICAgICAibWl0ZsO8aGxlbmQiLAogICAgICAiYXVmbWVya3NhbSIsCiAgICAgICJzZW5zaWJlbCIsCiAgICAgICJ2ZXJzdMOkbmRuaXN2b2xsIiwKICAgICAgImhpbGZzYmVyZWl0IiwKICAgICAgImFjaHRzYW0iLAogICAgICAid2Focm5laG1lbmQiLAogICAgICAidW50ZXJzdMO8dHplbmQiLAogICAgICAiYmVkYWNodCIsCiAgICAgICJ6dWdld2FuZHQiLAogICAgICAibWl0ZGVua2VuZCIsCiAgICAgICJyZXNwZWt0aWVyZW5kIiwKICAgICAgInNvemlhbCBhdWZtZXJrc2FtIiwKICAgICAgIndhcm1oZXJ6aWciLAogICAgICAiZnJldW5kbGljaCB6dWdld2FuZHQiLAogICAgICAidW1zaWNodGlnIgogICAgXSwKICAgICJuZXV0cmFsIjogWwogICAgICAiYXVmbWVya3NhbSIsCiAgICAgICJiZW9iYWNodGVuZCIsCiAgICAgICJzaXR1YXRpb25zYWJow6RuZ2lnIHLDvGNrc2ljaHRzdm9sbCIsCiAgICAgICJnZWxlZ2VudGxpY2ggZWluZsO8aGxzYW0iLAogICAgICAic2Nod2Fua2VuZCIsCiAgICAgICJ6dXLDvGNraGFsdGVuZCIsCiAgICAgICJ1bnNpY2hlciBpbSBVbWdhbmciLAogICAgICAidm9yc2ljaHRpZyIsCiAgICAgICJhYndhcnRlbmQiLAogICAgICAic2VsZWt0aXYgZW1wYXRoaXNjaCIsCiAgICAgICJ0ZWlscyByw7xja3NpY2h0c3ZvbGwgdGVpbHMgw7xiZXJnZWhlbmQiLAogICAgICAicGFzc2l2IiwKICAgICAgInJlYWdpZXJlbmQiLAogICAgICAid2VuaWcgaW5pdGlhdGl2IiwKICAgICAgImFuZ2VwYXNzdCIsCiAgICAgICJ1bmF1ZmbDpGxsaWciLAogICAgICAiZGlzdGFuemllcnQiLAogICAgICAibsO8Y2h0ZXJuIiwKICAgICAgInNhY2hsaWNoIiwKICAgICAgInp1csO8Y2tnZW5vbW1lbiIKICAgIF0sCiAgICAibmVnYXRpdiI6IFsKICAgICAgInLDvGNrc2ljaHRzbG9zIiwKICAgICAgImdsZWljaGfDvGx0aWciLAogICAgICAiZWdvemVudHJpc2NoIiwKICAgICAgInVuc2Vuc2liZWwiLAogICAgICAia2FsdCIsCiAgICAgICJ1bmF1Zm1lcmtzYW0iLAogICAgICAiZ2Vmw7xobGxvcyIsCiAgICAgICJhY2h0bG9zIiwKICAgICAgIsO8YmVyZ2VoZW5kIiwKICAgICAgImlnbm9yYW50IiwKICAgICAgInNlbGJzdGJlem9nZW4iLAogICAgICAid2VuaWcgbWl0ZsO8aGxlbmQiLAogICAgICAiZGlzdGFuemxvcyIsCiAgICAgICJ2ZXJsZXR6ZW5kIiwKICAgICAgInVuaW50ZXJlc3NpZXJ0IiwKICAgICAgImVtcGF0aGllbG9zIiwKICAgICAgImdyb2IiLAogICAgICAiaGFydGhlcnppZyIsCiAgICAgICJibGluZCBmw7xyIGFuZGVyZSIsCiAgICAgICJtaXNzYWNodGVuZCIKICAgIF0KICB9LAogICJGYWlybmVzc191bmRfUmVnZWxuIjogewogICAgInBvc2l0aXYiOiBbCiAgICAgICJmYWlyIiwKICAgICAgInJlZ2VsYmV3dXNzdCIsCiAgICAgICJnZXJlY2h0IiwKICAgICAgInZlcmzDpHNzbGljaCIsCiAgICAgICJ6dXZlcmzDpHNzaWciLAogICAgICAicmVnZWxrb25mb3JtIiwKICAgICAgInZlcmFudHdvcnR1bmdzYmV3dXNzdCIsCiAgICAgICJrb3JyZWt0IiwKICAgICAgInZvcmJpbGRsaWNoIiwKICAgICAgImtvbnNlcXVlbnQiLAogICAgICAiZWhybGljaCIsCiAgICAgICJpbnRlZ2VyIiwKICAgICAgImRpc3ppcGxpbmllcnQiLAogICAgICAib3JkbnVuZ3N0cmV1IiwKICAgICAgInZlcnRyYXVlbnN3w7xyZGlnIiwKICAgICAgImdld2lzc2VuaGFmdCIsCiAgICAgICJzdGFiaWwgcmVnZWxvcmllbnRpZXJ0IiwKICAgICAgInBmbGljaHRiZXd1c3N0IiwKICAgICAgImtsYXIgc3RydWt0dXJpZXJ0IiwKICAgICAgInp1dmVybMOkc3NpZyByZWdlbGhhbHRlbmQiCiAgICBdLAogICAgIm5ldXRyYWwiOiBbCiAgICAgICJtZWlzdCByZWdlbGtvbmZvcm0iLAogICAgICAic2l0dWF0aW9uc2FiaMOkbmdpZyByZWdlbHRyZXUiLAogICAgICAiZ2VsZWdlbnRsaWNoIGFid2VpY2hlbmQiLAogICAgICAic2Nod2Fua2VuZCIsCiAgICAgICJlcmlubmVydW5nc2JlZMO8cmZ0aWciLAogICAgICAidGVpbHMgcmVnZWxiZXd1c3N0IHRlaWxzIG5hY2hsw6Rzc2lnIiwKICAgICAgImFucGFzc2VuZCIsCiAgICAgICJ1bnNpY2hlciBiZWkgUmVnZWxuIiwKICAgICAgIndlY2hzZWxoYWZ0IiwKICAgICAgImFiaMOkbmdpZyB2b24gQW5sZWl0dW5nIiwKICAgICAgIsO8YmVyd2llZ2VuZCByZWdlbGdlcmVjaHQiLAogICAgICAidW5hdWZmw6RsbGlnIiwKICAgICAgIm1vZGVyYXQgenV2ZXJsw6Rzc2lnIiwKICAgICAgImlua29uc2VxdWVudCIsCiAgICAgICJiZWRpbmd0IHZlcmzDpHNzbGljaCIsCiAgICAgICJwYXNzaXYgcmVnZWxiZWZvbGdlbmQiLAogICAgICAibmFjaCBBdWZmb3JkZXJ1bmciLAogICAgICAiZHVyY2hzY2huaXR0bGljaCByZWdlbG9yaWVudGllcnQiLAogICAgICAibMO8Y2tlbmhhZnQiLAogICAgICAidW5iZXN0w6RuZGlnIgogICAgXSwKICAgICJuZWdhdGl2IjogWwogICAgICAidW5mYWlyIiwKICAgICAgInJlZ2VsbWlzc2FjaHRlbmQiLAogICAgICAiZ3JlbnrDvGJlcnNjaHJlaXRlbmQiLAogICAgICAidW56dXZlcmzDpHNzaWciLAogICAgICAidW5laHJsaWNoIiwKICAgICAgIm1hbmlwdWxhdGl2IiwKICAgICAgInJlZ2Vsd2lkcmlnIiwKICAgICAgIndpZGVyc2V0emxpY2giLAogICAgICAiaW5rb25zZXF1ZW50IiwKICAgICAgInZlcmFudHdvcnR1bmdzbG9zIiwKICAgICAgInVuYmVyZWNoZW5iYXIiLAogICAgICAicmVzcGVrdGllcnQgUmVnZWxuIG5pY2h0IiwKICAgICAgInRyaWNrcmVpY2ggenUgZWlnZW5lbSBWb3J0ZWlsIiwKICAgICAgIsO8YmVydHJpdHQgR3JlbnplbiIsCiAgICAgICJhYnNpY2h0bGljaCByZWdlbGJyZWNoZW5kIiwKICAgICAgImlsbG95YWwiLAogICAgICAidW5hdWZyaWNodGlnIiwKICAgICAgImNoYW90aXNjaCBpbSBSZWdlbHZlcmhhbHRlbiIsCiAgICAgICJub3JtdmVybGV0emVuZCIsCiAgICAgICJ1bnp1dmVybMOkc3NpZyBpbSBWZXJoYWx0ZW4iCiAgICBdCiAgfSwKICAiS29tbXVuaWthdGlvbnN2ZXJoYWx0ZW4iOiB7CiAgICAicG9zaXRpdiI6IFsKICAgICAgImF1Zm1lcmtzYW0iLAogICAgICAienVow7ZyZW5kIiwKICAgICAgImdlc3Byw6RjaHNmw6RoaWciLAogICAgICAicmVzcGVrdHZvbGwiLAogICAgICAia2xhciBhdXNkcsO8Y2tlbmQiLAogICAgICAicnVoaWcgc3ByZWNoZW5kIiwKICAgICAgImFuZ2VtZXNzZW4iLAogICAgICAiZGlhbG9nZsOkaGlnIiwKICAgICAgIndlcnRzY2jDpHR6ZW5kIGtvbW11bml6aWVyZW5kIiwKICAgICAgIm9mZmVuIiwKICAgICAgInN0cnVrdHVyaWVydCBzcHJlY2hlbmQiLAogICAgICAiYWRyZXNzYXRlbmdlcmVjaHQiLAogICAgICAiZnJldW5kbGljaCBmb3JtdWxpZXJlbmQiLAogICAgICAiYXVzcmVkZW4gbGFzc2VuZCIsCiAgICAgICJyZWZsZWt0aWVydCBzcHJlY2hlbmQiLAogICAgICAiaMO2ZmxpY2giLAogICAgICAidmVyYmluZGxpY2gga29tbXVuaXppZXJlbmQiLAogICAgICAidmVyc3TDpG5kbGljaCIsCiAgICAgICJzYWNobGljaCIsCiAgICAgICJrb29wZXJhdGl2IGltIEdlc3Byw6RjaCIKICAgIF0sCiAgICAibmV1dHJhbCI6IFsKICAgICAgIm1pdHRlaWxzYW0iLAogICAgICAibGViaGFmdCIsCiAgICAgICJ3ZWNoc2VsaGFmdCIsCiAgICAgICJnZWxlZ2VudGxpY2ggdW50ZXJicmVjaGVuZCIsCiAgICAgICJzaXR1YXRpb25zYWJow6RuZ2lnIiwKICAgICAgInp1csO8Y2toYWx0ZW5kIiwKICAgICAgInVuc2ljaGVyIHNwcmVjaGVuZCIsCiAgICAgICJ2b3JzaWNodGlnIiwKICAgICAgImFid2FydGVuZCIsCiAgICAgICJ3ZW5pZyBpbml0aWF0aXYiLAogICAgICAic2Nod2Fua2VuZCIsCiAgICAgICJwYXNzaXYgaW0gR2VzcHLDpGNoIiwKICAgICAgInJlYWdpZXJlbmQiLAogICAgICAibW9kZXJhdCBiZXRlaWxpZ3QiLAogICAgICAidGVpbHMga2xhciB0ZWlscyB1bmtsYXIiLAogICAgICAiYW5nZXBhc3N0IiwKICAgICAgInVuYXVmZsOkbGxpZyIsCiAgICAgICJzcG9yYWRpc2NoIGFrdGl2IiwKICAgICAgImxlaXNlIiwKICAgICAgImtuYXBwIgogICAgXSwKICAgICJuZWdhdGl2IjogWwogICAgICAidW50ZXJicmVjaGVuZCIsCiAgICAgICJsYXV0IiwKICAgICAgImRvbWluaWVyZW5kIiwKICAgICAgInVuZ2VoZW1tdCIsCiAgICAgICJzdMO2cmVuZCIsCiAgICAgICJkYXp3aXNjaGVucnVmZW5kIiwKICAgICAgInJlc3Bla3Rsb3Mgc3ByZWNoZW5kIiwKICAgICAgInBvbHRlcm5kIiwKICAgICAgImFid2VydGVuZCIsCiAgICAgICJiZWxlaHJlbmQiLAogICAgICAiw7xiZXJnZWhlbmQiLAogICAgICAibmljaHQgenVow7ZyZW5kIiwKICAgICAgImFnZ3Jlc3NpdiBpbSBUb24iLAogICAgICAicHJvdm96aWVyZW5kIiwKICAgICAgInZlcmxldHplbmQgc3ByZWNoZW5kIiwKICAgICAgIm1vbm9sb2dpc2llcmVuZCIsCiAgICAgICJyZWNodGhhYmVyaXNjaCIsCiAgICAgICJ1bmtvbnRyb2xsaWVydCIsCiAgICAgICJjaGFvdGlzY2ggc3ByZWNoZW5kIiwKICAgICAgInVuaMO2ZmxpY2giCiAgICBdCiAgfQp9Cg==";

function decodeEmbeddedCategories() {
  const binary = atob(CATEGORIES_BASE64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

const PRONOUNS = {
  m: {
    subject: "Er",
    subjectLower: "er",
    possessiveAcc: "seinen",
  },
  w: {
    subject: "Sie",
    subjectLower: "sie",
    possessiveAcc: "ihren",
  },
};

const state = {
  categories: {},
  pools: {},
  displayed: {},
  selectedKeys: new Set(),
  selectedWords: [],
  currentGender: "m",
};

const selectionView = document.getElementById("selection-view");
const resultView = document.getElementById("result-view");
const wordGrid = document.getElementById("word-grid");
const summaryContainer = document.getElementById("summary-container");
const generatedTextEl = document.getElementById("generated-text");
const loadingOverlay = document.getElementById("loading-overlay");

const diceBtn = document.getElementById("dice-btn");
const submitBtn = document.getElementById("submit-btn");
const copyBtn = document.getElementById("copy-btn");
const backBtn = document.getElementById("back-btn");

const genderToggleSelection = document.getElementById("gender-toggle-selection");
const genderToggleResult = document.getElementById("gender-toggle-result");

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function poolKey(category, rating) {
  return `${category}|${rating}`;
}

function showLoading(visible) {
  loadingOverlay.classList.toggle("hidden", !visible);
}

function initPools() {
  state.pools = {};
  state.displayed = {};
  state.selectedKeys = new Set();

  for (const category of CATEGORY_ORDER) {
    const ratings = state.categories[category] || {};
    for (const { key: rating } of RATINGS) {
      const key = poolKey(category, rating);
      const words = Array.isArray(ratings[rating]) ? ratings[rating] : [];
      const firstPass = shuffle(words);
      const secondPass = shuffle(words);
      state.pools[key] = {
        words: [...firstPass, ...secondPass],
        index: 0,
      };
      state.displayed[key] = drawNextWord(category, rating);
    }
  }
}

function drawNextWord(category, rating) {
  const key = poolKey(category, rating);
  const pool = state.pools[key];
  if (!pool || pool.words.length === 0) {
    return "";
  }

  if (pool.index >= pool.words.length) {
    return "";
  }

  const value = pool.words[pool.index];
  pool.index += 1;
  return value;
}

function renderGrid() {
  wordGrid.innerHTML = "";
  let visibleCardCount = 0;

  for (const category of CATEGORY_ORDER) {
    for (const { key: rating } of RATINGS) {
      const key = poolKey(category, rating);
      const word = state.displayed[key];
      if (!word) {
        continue;
      }

      const card = document.createElement("button");
      card.type = "button";
      card.className = `word-card ${rating}`;
      if (state.selectedKeys.has(key)) {
        card.classList.add("selected");
      }
      card.dataset.key = key;
      card.textContent = word;
      card.addEventListener("click", () => toggleCard(key));
      wordGrid.appendChild(card);
      visibleCardCount += 1;
    }
  }

  if (visibleCardCount === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-grid-text";
    emptyState.textContent = "Keine Begriffe mehr verfuegbar.";
    wordGrid.appendChild(emptyState);
  }
}

function toggleCard(key) {
  if (state.selectedKeys.has(key)) {
    state.selectedKeys.delete(key);
  } else {
    state.selectedKeys.add(key);
  }
  renderGrid();
}

function rollDice() {
  for (const category of CATEGORY_ORDER) {
    for (const { key: rating } of RATINGS) {
      const key = poolKey(category, rating);
      if (state.selectedKeys.has(key)) {
        continue;
      }
      state.displayed[key] = drawNextWord(category, rating);
    }
  }
  renderGrid();
}

function collectSelectedWords() {
  const selected = [];

  for (const key of state.selectedKeys) {
    const [category, rating] = key.split("|");
    const word = state.displayed[key];
    if (!word) {
      continue;
    }
    selected.push({ category, rating, word });
  }

  return selected;
}

function setGenderInToggle(container, gender) {
  const buttons = container.querySelectorAll(".gender-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.gender === gender);
  });
}

function setGender(gender) {
  state.currentGender = gender;
  setGenderInToggle(genderToggleSelection, gender);
  setGenderInToggle(genderToggleResult, gender);
}

function showSelectionView() {
  resultView.hidden = true;
  selectionView.hidden = false;
}

function showResultView() {
  selectionView.hidden = true;
  resultView.hidden = false;
}

function renderSummary() {
  summaryContainer.innerHTML = "";

  const tags = document.createElement("div");
  tags.className = "tags";

  for (const entry of state.selectedWords) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = entry.word;
    tags.appendChild(tag);
  }

  summaryContainer.appendChild(tags);

  if (state.selectedWords.length === 0) {
    summaryContainer.textContent = "Keine Begriffe ausgewaehlt.";
  }
}

function joinWords(words) {
  const cleaned = words.filter((word) => typeof word === "string" && word.trim()).map((word) => word.trim());
  if (cleaned.length === 0) {
    return "";
  }
  if (cleaned.length === 1) {
    return cleaned[0];
  }
  if (cleaned.length === 2) {
    return `${cleaned[0]} und ${cleaned[1]}`;
  }
  return `${cleaned.slice(0, -1).join(", ")} und ${cleaned[cleaned.length - 1]}`;
}

function groupSelectedWords(selectedWords) {
  const grouped = {};
  for (const item of selectedWords) {
    const category = String(item.category || "").trim();
    const word = String(item.word || "").trim();
    if (!category || !word) {
      continue;
    }

    if (!Array.isArray(grouped[category])) {
      grouped[category] = [];
    }

    if (!grouped[category].includes(word)) {
      grouped[category].push(word);
    }
  }
  return grouped;
}

function sentenceForCategory(category, words, pronouns) {
  const joined = joinWords(words);
  const subj = pronouns.subjectLower;

  if (category === "Umgang_mit_Mitschuelern") {
    return `Im Umgang mit Mitschuelerinnen und Mitschuelern zeigt ${subj} sich ${joined}.`;
  }
  if (category === "Teamfaehigkeit") {
    return `In der Zusammenarbeit zeigt ${subj} sich ${joined}.`;
  }
  if (category === "Konfliktverhalten") {
    return `In Konfliktsituationen reagiert ${subj} ${joined}.`;
  }
  if (category === "Ruecksichtnahme_und_Empathie") {
    return `Hinsichtlich Ruecksichtnahme und Empathie begegnet ${subj} anderen ${joined}.`;
  }
  if (category === "Fairness_und_Regeln") {
    return `Im Bereich Fairness und Regeln verhaelt ${subj} sich ${joined}.`;
  }
  if (category === "Kommunikationsverhalten") {
    return `Im kommunikativen Verhalten wirkt ${subj} ${joined}.`;
  }
  return "";
}

function generateTemplateText(selectedWords, gender) {
  const pronouns = PRONOUNS[gender] || PRONOUNS.m;
  const grouped = groupSelectedWords(selectedWords);
  const sentences = [];

  for (const category of CATEGORY_ORDER) {
    const words = grouped[category] || [];
    if (words.length === 0) {
      continue;
    }

    const sentence = sentenceForCategory(category, words, pronouns);
    if (sentence) {
      sentences.push(sentence);
    }
  }

  if (sentences.length === 0) {
    return `${pronouns.subject} zeigt im schulischen Alltag ein insgesamt unauffaelliges Sozialverhalten.`;
  }

  sentences.push(`Insgesamt praegen diese Merkmale ${pronouns.possessiveAcc} Umgang mit anderen im Schulalltag.`);
  return sentences.join(" ");
}

function submitSelection() {
  const selectedWords = collectSelectedWords();
  if (selectedWords.length === 0) {
    window.alert("Bitte waehle mindestens einen Begriff aus.");
    return;
  }

  state.selectedWords = selectedWords;
  generatedTextEl.textContent = generateTemplateText(selectedWords, state.currentGender);

  renderSummary();
  showResultView();
}

function regenerateForGender(gender) {
  setGender(gender);

  if (state.selectedWords.length === 0) {
    return;
  }

  generatedTextEl.textContent = generateTemplateText(state.selectedWords, state.currentGender);
}

async function copyGeneratedText() {
  const text = generatedTextEl.textContent || "";
  if (!text.trim()) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    window.alert("Text wurde kopiert.");
  } catch {
    window.alert("Kopieren nicht moeglich.");
  }
}

function bindGenderToggle(container, onChange) {
  container.querySelectorAll(".gender-btn").forEach((btn) => {
    btn.addEventListener("click", () => onChange(btn.dataset.gender));
  });
}

function loadCategories() {
  state.categories = decodeEmbeddedCategories();
}

async function init() {
  showLoading(true);
  try {
    loadCategories();
    initPools();
    renderGrid();
    setGender("m");
    showSelectionView();
  } catch (error) {
    window.alert(error.message || "Initialisierung fehlgeschlagen.");
  } finally {
    showLoading(false);
  }
}

bindGenderToggle(genderToggleSelection, (gender) => setGender(gender));
bindGenderToggle(genderToggleResult, (gender) => regenerateForGender(gender));

diceBtn.addEventListener("click", rollDice);
submitBtn.addEventListener("click", submitSelection);
copyBtn.addEventListener("click", copyGeneratedText);
backBtn.addEventListener("click", showSelectionView);

init();
